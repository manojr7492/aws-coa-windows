# MetricSqlBody

A raw SQL metric's body. `expression` and `sourceTable` are withheld without `viewSource`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**expression** | [**MetricExpression**](MetricExpression.md) |  | [optional] 
**data_source_id** | **str** | Data source identifier reference. | 
**source_table** | **str** | Source table name reference. | [optional] 

## Example

```python
from coa_control_plane_server.models.metric_sql_body import MetricSqlBody

# TODO update the JSON string below
json = "{}"
# create an instance of MetricSqlBody from a JSON string
metric_sql_body_instance = MetricSqlBody.from_json(json)
# print the JSON string representation of the object
print(MetricSqlBody.to_json())

# convert the object into a dict
metric_sql_body_dict = metric_sql_body_instance.to_dict()
# create an instance of MetricSqlBody from a dict
metric_sql_body_from_dict = MetricSqlBody.from_dict(metric_sql_body_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


