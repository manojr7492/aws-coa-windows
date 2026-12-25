# EvaluateCatalogFilterField

One graph metric's filter field for one entity.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**metric_id** | **str** | The metric&#39;s id, as in &#x60;metrics&#x60;. | 
**entity_id** | **str** | The entity whose members the metric aggregates over, as in &#x60;entities&#x60;. | 
**var_field** | **str** | The filter field, &#x60;dataset.field&#x60;: a call filters it with &#x60;{dimension: field, operator: \&quot;equals\&quot;}&#x60;. | 
**entity_class** | **str** | The class of the field&#39;s values (an IRI), from the field&#39;s &#x60;entityClass&#x60;. | 

## Example

```python
from coa_control_plane_server.models.evaluate_catalog_filter_field import EvaluateCatalogFilterField

# TODO update the JSON string below
json = "{}"
# create an instance of EvaluateCatalogFilterField from a JSON string
evaluate_catalog_filter_field_instance = EvaluateCatalogFilterField.from_json(json)
# print the JSON string representation of the object
print(EvaluateCatalogFilterField.to_json())

# convert the object into a dict
evaluate_catalog_filter_field_dict = evaluate_catalog_filter_field_instance.to_dict()
# create an instance of EvaluateCatalogFilterField from a dict
evaluate_catalog_filter_field_from_dict = EvaluateCatalogFilterField.from_dict(evaluate_catalog_filter_field_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


