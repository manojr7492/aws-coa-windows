# DeployOntologyVersionResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**deployment_id** | **str** | Identifier to poll with &#x60;GetOntologyDeployment&#x60;. | 

## Example

```python
from coa_control_plane_server.models.deploy_ontology_version_response_content import DeployOntologyVersionResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of DeployOntologyVersionResponseContent from a JSON string
deploy_ontology_version_response_content_instance = DeployOntologyVersionResponseContent.from_json(json)
# print the JSON string representation of the object
print(DeployOntologyVersionResponseContent.to_json())

# convert the object into a dict
deploy_ontology_version_response_content_dict = deploy_ontology_version_response_content_instance.to_dict()
# create an instance of DeployOntologyVersionResponseContent from a dict
deploy_ontology_version_response_content_from_dict = DeployOntologyVersionResponseContent.from_dict(deploy_ontology_version_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


